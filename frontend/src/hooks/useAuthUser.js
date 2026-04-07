import { useQuery } from "@tanstack/react-query"
import { getAuthUser } from "../lib/api"

const useAuthUser = () => {
  // 1. Destructure data (rename it to authUser) and isLoading
  const { data: authUser, isLoading } = useQuery({
    queryKey: ["authUser"],
    queryFn: getAuthUser,
    retry: false, 
  });

  // 2. Return the renamed data and the loading state
  return { 
    isLoading, 
    authUser: authUser?.user || authUser // Adjust based on your API response structure
  };
}

export default useAuthUser