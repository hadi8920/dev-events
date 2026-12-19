import connectDB from "@/lib/mongodb"
import {v2 as cloudinary, UploadApiResponse} from "cloudinary"
import {NextRequest , NextResponse} from "next/server"
import Event, { generateSlug } from "@/database/event.model"


export async function POST(req: NextRequest){
    try {
        await connectDB();

        let formData: FormData;
        try{
            formData = await req.formData();
        }catch{
            return NextResponse.json({message : "Request body must be multipart/form-data"} , {status : 400})
        }

        const file = formData.get("image")

        if(!(file instanceof File) || file.size === 0){
            return NextResponse.json({message : "Image file is required"} , {status : 400})
        }

        let tags: unknown;
        let agenda: unknown;
        try{
            tags = JSON.parse(String(formData.get("tags") ?? "[]"));
            agenda = JSON.parse(String(formData.get("agenda") ?? "[]"));
        }catch{
            return NextResponse.json({message : "Tags and agenda must be JSON arrays"} , {status : 400})
        }

        const fields: Record<string, unknown> = Object.fromEntries(formData.entries());
        delete fields.image;

        // Validate everything before uploading so invalid requests don't leave orphaned images
        const event = new Event({...fields, tags, agenda, image : "pending-upload"});
        await event.validate();

        if(await Event.exists({slug : generateSlug(event.title)})){
            return NextResponse.json({message : "An event with this title already exists"} , {status : 409})
        }

        const buffer = Buffer.from(await file.arrayBuffer())

        let uploadResult: UploadApiResponse;
        try{
            uploadResult = await new Promise<UploadApiResponse>((resolve , reject) => {
                cloudinary.uploader.upload_stream({resource_type : "image" , folder : "DevEvents"} , (error , result)=>{
                    if(error || !result) return reject(error ?? new Error("Image upload failed"))
                    resolve(result)
                }).end(buffer)
            })
        }catch(uploadError){
            console.error("[POST /api/events] Cloudinary upload failed", uploadError)
            const status = (uploadError as {http_code?: number}).http_code
            const message = status === 401
                ? "Image upload failed: Cloudinary rejected the credentials. Check CLOUDINARY_URL."
                : "Image upload failed. Please try again."
            return NextResponse.json({message} , {status : 502})
        }

        event.image = uploadResult.secure_url
        const createdEvent = await event.save();

        return NextResponse.json({message : "Event created successfully" , event : createdEvent} , {status : 201})
    }catch(e){
        if(typeof e === "object" && e !== null && "code" in e && e.code === 11000){
            return NextResponse.json({message : "An event with this title already exists"} , {status : 409})
        }
        if(e instanceof Error && (e.name === "ValidationError" || e.message.startsWith("Invalid"))){
            return NextResponse.json({message : e.message} , {status : 400})
        }
        console.error("[POST /api/events]", e)
        return NextResponse.json({message :"Something went wrong" , error : e instanceof Error ? e.message : "Unknown error"} , {status : 500})
    }
}

export async function GET(){
    try{
        await connectDB();
        const events = await Event.find().sort({createdAt : -1})

        return NextResponse.json({message : "Events fetched successfully" , events})
    }catch(error){
        console.error("[GET /api/events]", error);
        const message =
            error instanceof Error && error.message.includes("MONGODB_URI")
                ? error.message
                : "Event fetching failed. Check the server logs for details.";
        return NextResponse.json({message}, {status : 500})
    }
}
