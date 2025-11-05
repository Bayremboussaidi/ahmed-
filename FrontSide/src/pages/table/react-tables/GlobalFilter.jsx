import React, { useState } from "react";
import Textinput from "@/components/ui/Textinput";
import Icon from "@/components/ui/Icon";
const GlobalFilter = ({ filter, setFilter, placeholder, className }) => {
  const [value, setValue] = useState(filter);
  const onChange = (e) => {
    setValue(e.target.value);
    setFilter(e.target.value || undefined);
  };
  return (
    <div>
      <Textinput
        value={value || ""}
        onChange={onChange}
        placeholder={placeholder || "search..."}
        className={className}
        hasicon={true}
        icon={<Icon icon="heroicons-outline:magnifying-glass" className="text-blue-400 text-lg" />}
      />
    </div>
  );
};

export default GlobalFilter;
