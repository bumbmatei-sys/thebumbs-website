import type {Metadata} from "next";
import {MinistryAdmin} from "@/components/admin/ministry-admin";
export const metadata:Metadata={title:"Ministry Admin",robots:{index:false,follow:false}};
export default function AdminPage(){return <MinistryAdmin/>;}
