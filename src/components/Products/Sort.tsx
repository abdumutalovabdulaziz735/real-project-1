
import Select, { type SingleValue } from "react-select";
import { productStore } from "../../store/ProductStore"; // 
interface Option {
    value: string;
    label: string;
}

const Sort = () => { 
    const setSelect = productStore(state => state.setSelect);

    const options: Option[] = [
        { value: "", label: "Default" },
        { value: "title", label: "Name" },
        { value: "price", label: "Price" },
        { value: "rating", label: "Rating" },
    ];

    const handleChange = (data: SingleValue<Option>) => {
        if (data) {
            setSelect(data.value);
        }
    };

    return <Select onChange={handleChange} options={options} />;
};

export default Sort;