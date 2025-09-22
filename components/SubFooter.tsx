import Link from "next/link";
import Image from "next/image";

const SubFooter = () => {
  return (
    <>
      <div className="bg-gray-900 text-white text-center py-4 text-sm">
        Copyright © 2025 K.K. Ubani & Co. All Rights Reserved.
      </div>

      <div className="mt-5 text-center text-xs text-gray-500 flex justify-center">
        <Link href="https://ibiz.name.ng/">
          iBiz Businees Suite
        </Link>
      </div>
    </>
  );
};

export default SubFooter;
