"use client";

import useSWR from "swr";
import CategoryProductComponent, {
  CategoryInf,
} from "./CategoryProductComponent";

const fetcher = async (url: string) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch categories");
  return res.json();
};

export default function CategoryProductListComponent() {
  const { data, error, isLoading } = useSWR<CategoryInf[]>(
    `/api/categories`,
    fetcher,
  );

  if (error) return <div>failed to load</div>;
  if (isLoading || !data) return <div>Loading...</div>;

  return (
    <section className="grid grid-cols-1 gap-4 p-4 md:grid-cols-3">
      {data.map(({ slug, name, url }) => (
        <CategoryProductComponent
          key={slug}
          slug={slug}
          name={name}
          url={url}
        />
      ))}
    </section>
  );
}



// "use client";

// import useSWR from 'swr'
// import CategoryProductComponent, {CategoryInf,} from "./CategoryProductComponent";

// // const fetcher =async (arg: string) => fetch(arg)
// //     .then((data) => data.json()) //json to js object
// //     .then(data => data) //return data as is object
// //     .catch(error => error)
// const fetcher = async (url: string) => {
//   const res = await fetch(url);
//   if (!res.ok) throw new Error("Failed to fetch categories");
//   return res.json();
// };

// export default function CategoryproductListComponent() {
//     // userSWR to fetch data from api
//     // endpoint api , promise
//     const { data, error, isLoading } = useSWR<CategoryInf[]>(
//       `/api/categories`,fetcher
//     );

//     //state of promise
//     //pending= isLosding, resolve =data, rejected

//     // handle error and loading
//     if (error) return <div>failed to load</div>
//     if (isLoading) return <div>loading...</div>

//     return (
//       <section className="container grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 p-4">
//         {data.map(({ slug, name, url }: CategoryInf) => (
//           <CategoryProductComponent
//             key={slug}
//             slug={slug}
//             name={name}
//             url={url}
//           />
//         ))}
//       </section>
//     );

// }
