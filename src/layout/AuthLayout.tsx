import type { PropsWithChildren } from "react";

export default function AuthLayout(props: PropsWithChildren) {
  return (
    <div className="relative h-screen bg-linear-to-l from-[#4ca1af] to-[#c4e0e5]">
      <div className="w-75 p-8 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded shadow-2xl">
        <img src="logo.png" className="m-auto" />
        {props.children}
      </div>
    </div>
  );
}
