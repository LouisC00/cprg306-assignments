import Link from "next/link";
export default function StudentInfo() {
  return (
    <div>
      <p className="text-white">Tsz Fung Cheung</p>
      <p>
        <Link href="https://github.com/LouisC00/cprg306-assignments " className="text-white">
          https://github.com/LouisC00/cprg306-assignments 
        </Link>
      </p>
    </div>
  );
}
