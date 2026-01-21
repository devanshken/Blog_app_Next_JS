import React from 'react'
import axios from 'axios';
import Link from 'next/link';

const page = async () => {
    const res = await axios.get('https://jsonplaceholder.typicode.com/posts');
    const data = res.data;
    
    
  return (
    <div>
        <p>Blogs List :</p>
        <br/>
        <ol className='grid grid-cols-4 gap-4'>
            {data.map((item,index)=>
                <li key={index}><Link href={`/blog/${item.id}`}>{item.title}</Link></li>
            )}
        </ol>
    </div>
  )
}

export default page