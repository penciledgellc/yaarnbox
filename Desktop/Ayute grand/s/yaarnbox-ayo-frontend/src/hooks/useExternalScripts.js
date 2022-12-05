import { useEffect } from "react";

export default function useExternalScript (pathToScript) {
    
    useEffect(() => {
        const script = document.createElement('script');
        script.src = pathToScript;
        script.defer = true;
        script.type = "text/javascript";
        script.setAttribute("crossorigin", "anonymous");
        document.body.appendChild(script);
        
        return () => {
            document.body.removeChild(script);
        };

    }, []);
    
};
  