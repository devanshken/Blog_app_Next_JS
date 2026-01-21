
import React from "react";
import axios from "axios";
import { notFound } from "next/navigation";
import Display from "@/components/Display";

const Page = async ({params}) => {
  const {slug} = await params;
  const res = await axios.get(`https://jsonplaceholder.typicode.com/posts/${slug}`)
  const data = res.data
  if(!data){
    notFound()
  }
  return (
    
    <div>
      <Display obj = {data}/>
    </div>
  );
};

export default Page;    
