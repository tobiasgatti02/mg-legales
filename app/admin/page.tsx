import type { Metadata } from "next"
import { BlogAdmin } from "@/components/blog-admin"
export const metadata: Metadata = {title:"Administración del blog | MG Legales",robots:{index:false,follow:false,googleBot:{index:false,follow:false}}}
export default function Admin() { return <BlogAdmin/> }
