import React from "react";

const Header = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-10 ">
      <h1 className="text-2xl font-bold ">اطلاعات کشور ها </h1>
      <p className="text-lg font-light">
        {" "}
        لطفا نام کشور مورد نظر خود را وارد کنید
      </p>
    </div>
  );
};

export default Header;
