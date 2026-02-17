import { useState, useEffect } from "react";




// 4 - custom hook
export const useFetch = (url) => {

    const [data, setData] = useState(null);
    const [itemId, setItemId] = useState(null);

    // 5 - refatorando o POST
    const [config, setConfig] = useState(null);
    const [method, setMethod] = useState(null);
    const [callFetch, setCallFetch] = useState(false);

    // 6 - estado de loading
    const [loading, setLoading] = useState(false);

    // 7 - Tratando Erros
    const [error, setError] = useState(null);

    // 5 - refatorando o POST
    const httpConfig = (data, method) => {


        if (method === "POST") {
            setConfig({
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(data),
            })

            setMethod(method);

        } else if (method === "DELETE") {

            setConfig({
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                },
            })

            setItemId(data);
            setMethod(method);

        }
    }

    useEffect(() => {
        // Carregando os dados
        const fetchData = async () => {

            // 6 - estado de loading
            setLoading(true);

            try {

                const res = await fetch(url);

                const json = await res.json();

                setData(json);

            } catch (error) {

                console.log(error.message);
                setError("Houve algum erro ao carregar os dados!");
            }

            setLoading(false);

        }

        fetchData();

    }, [url, callFetch]);

    // 5 - refatorando POST

    useEffect(() => {

        const httpRequest = async () => {
            
           

            if (method == 'POST') {

                let fetchOptions = [url, config];

                const res = await fetch(...fetchOptions);

                const json = await res.json();

                //é executado automaticamente um requisição do GET quando o post é concluido
                setCallFetch(json);

            } else if (method == 'DELETE') {

                const newUrl = url + "/" + itemId; 

                let fetchOptions = [newUrl, config];

                const res = await fetch(...fetchOptions);

                const json = await res.json();

                //é executado automaticamente um requisição do GET quando o DELETE é concluido
                setCallFetch(json);
            } 
        }

        httpRequest();

    }, [config, method, url])


    return { data, httpConfig, loading, error }

}