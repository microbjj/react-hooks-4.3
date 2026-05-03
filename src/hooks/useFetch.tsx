import { useCallback, useEffect, useState } from 'react'

type Params = Record<string, string | number>

type FetchOptions = {
    params?: Params
}

const buildUrl = (url: string, params?: Params) => {
    const newUrl = new URL(url)

    if (params) {
        Object.entries(params).forEach(([key, value]) => {
            newUrl.searchParams.set(key, String(value))
        })
    }

    return newUrl.toString()
}

export function useFetch(url: string) {
    const [data, setData] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)

    const fetchData = useCallback(
        async (options?: FetchOptions) => {
            setError(null)

            const finalUrl = buildUrl(url, options?.params)

            try {
                const response = await fetch(finalUrl)

                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`)
                }

                const result = await response.json()
                setData(result)
            } catch (err) {
                setError(err)
            } finally {
                setIsLoading(false)
            }
        },
        [url],
    )

    useEffect(() => {
        fetchData()
    }, [fetchData])

    const refetch = useCallback(
        (newOptions?: FetchOptions) => {
            void fetchData(newOptions)
        },
        [fetchData],
    )

    return { data, isLoading, error, refetch }
}
