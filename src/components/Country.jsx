import React, { useEffect, useState } from "react";

const Country = () => {
  const [input, setInput] = useState("");
  const [show, setShow] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(input);
  };
  const handleClick = () => {
    async function fetching() {
      try {
        const res = await fetch(`https://restcountries.com/v3.1/name/${input}`);
        console.log(res);
        if (!res.ok) throw new Error("this Country is not a Country");
        const data = await res.json();
        setShow(data);
        setInput("");
      } catch (err) {
        console.error(err);
        setError(err.message);
      }
    }
    fetching();
    setInput("");
  };
  useEffect(() => {
    console.log(show);
  }, [show]);

  return (
    <div>
      {error && (
        <p className="text-red-600 font-extrabold text-center">{error}</p>
      )}
      {show && (
        <div className=" hover:shadow-2xl  lg:m-10 rounded-2xl flex flex-col justify-between items-center lg:w-1/2 lg:mx-auto p-10">
          <h2 className="text-xl m-10">اسم کشور: {show[0].name.common}</h2>
          <img className="rounded-2xl" src={show[0].flags.png} alt="" />
          <p className="m-10 text-lg">
            جمعیت کشور: {show[0].population.toLocaleString()}
          </p>
          <p>پایتخت: {show[0].capital ? show[0].capital[0] : "نامشخص"}</p>
          <p>منطقه: {show[0].region}</p>
          <p>
            زبان‌ها:{" "}
            {show[0].languages
              ? Object.values(show[0].languages).join(", ")
              : "نامشخص"}
          </p>
          <p>
            واحد پول:{" "}
            {show[0].currencies
              ? Object.values(show[0].currencies)
                  .map((c) => c.name)
                  .join(", ")
              : "نامشخص"}
          </p>
          <p>مساحت: {show[0].area.toLocaleString()} km</p>
        </div>
      )}{" "}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-10 justify-center items-center mt-20"
      >
        <input
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setError(false);
            setShow("");
          }}
          type="text"
          name="country"
          placeholder="نام انگلیسی کشور مورد نظر را وارد نمایید..."
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 placeholder-gray-400"
        />
        <button
          onClick={handleClick}
          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg shadow-md hover:from-purple-600 hover:to-blue-500 hover:scale-105 transform transition duration-300"
        >
          ارسال
        </button>
      </form>
    </div>
  );
};

export default Country;
