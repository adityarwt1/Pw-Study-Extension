import  { useEffect, useState } from "react"

const CopyComponent = ({title, text}:{title:string,text:string})=>{
    const [error, setError] = useState<string>()
    const [isCopied , setCopied] = useState<boolean>(false)
    const handleCopy = async()=>{
        try {
            setError("")
        await navigator.clipboard.writeText(text)       
        setCopied(true)
        } catch (error) {
            setError("Unable to copy!")
        }
    }

    useEffect(()=>{
        const handleResetCopied = ()=>{
            setTimeout(() => {
                setCopied(false)
            }, 1000);
        }

        handleResetCopied()
    },[isCopied])
    return (
        <button title={title} onClick={handleCopy}>{error? error: isCopied ? "Copied!": title}</button>
    )
}

export default CopyComponent