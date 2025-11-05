import { files } from "@/constant/data";
import React from "react";

const Files = () => {
  return (
    <>
      <Card title="Files">
        <ul className="divide-y divide-slate-100 dark:divide-slate-700">
          {files.map((item, i) => (
            <li key={i} className="block py-[8px]">
              <div className="flex space-x-2 rtl:space-x-reverse">
                <div className="flex-1 flex space-x-2 rtl:space-x-reverse">
                  <div className="flex-none">
                    <div className="h-8 w-8">
                      <img
                        src={item.img}
                        alt=""
                        className="block w-full h-full object-cover rounded-full border hover:border-white border-transparent"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <span className="block text-slate-600 text-sm dark:text-slate-300">
                      {item.title}
                    </span>
                    <span className="block font-normal text-xs text-slate-500 mt-1">
                      {item.date}
                    </span>
                  </div>
                </div>
                <div className="flex-none">
                  <button
                    type="button"
                    className="text-xs text-slate-900 dark:text-white"
                  >
                    Download
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
};

export default Files;
