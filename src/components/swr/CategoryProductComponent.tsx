
import Link from "next/link";
export interface CategoryInf {
  slug: string;
  name: string;
  url: string;
}

export default function CategoryProductComponent({
  slug,
  name,
  url,
}: CategoryInf
){
  return (
    <section className="container border p-4">
      <h1>Category slug:{slug}</h1>
      <hr />
      <h2>Category Name: {name}</h2>
          <Link href={url} className="text-wrap text-blue-600">
              {url}
        
      </Link>
    </section>
  )
}
