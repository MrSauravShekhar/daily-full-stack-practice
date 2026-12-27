import { useEffect, useRef, useState } from "react";

function InputManagement() {
    const inputRef = useRef<HTMLInputElement>(null);
    const [name, setName] = useState<string>("");

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    function focusInput() {
        inputRef.current?.focus();
    }

    function clearInput() {
        if (inputRef.current !== null) {
            inputRef.current.value = "";
        }
    }

    function showName() {
        setName(inputRef.current?.value ?? "");
    }

    return (
        <>
            <input ref={inputRef} type="text" placeholder="Enter employee name" />
            <button onClick={focusInput}>Focus</button>
            <button onClick={clearInput}>Clear</button>
            <button onClick={showName}>Show Name</button>
            <h2>Employee: {name}</h2>
        </>
    );
}

export default InputManagement;
