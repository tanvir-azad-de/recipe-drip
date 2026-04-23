import { useEffect, useState } from "react";
import { fetchRecipes } from "@/app/api/spoonacular";
import { Recipe } from "@/app/types/domain/recipe/recipe";

export const useRecipes = (url: string) => {
  const [data, setData] = useState<Recipe[] | []>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const loadRecipes = async () => {
      setLoading(true);
      setErrorMsg(null)
      try {
        const data = await fetchRecipes(url);
        setData(data);
      } catch (err) {
        if (err instanceof Error) {
          setErrorMsg(err.message);
        } else {
          setErrorMsg("Something went wrong");
        }
      } finally {
        setLoading(false);
      }
    };
    
    loadRecipes()
    return () => {
      setData([])
    }
  }, [url, setLoading, setErrorMsg, setData])
  

  return { data, loading,errorMsg, setLoading, setData };
};
