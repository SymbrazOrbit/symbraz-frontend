import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getMyEmployerProfile, updateMyEmployerProfile } from "@/lib/api/profiles";
import type { UpdateEmployerProfilePayload } from "@/types/employer-profile";

const EMPLOYER_PROFILE_KEY = ["employer-profile"];

export function useEmployerProfile() {
  return useQuery({
    queryKey: EMPLOYER_PROFILE_KEY,
    queryFn: () => getMyEmployerProfile(),
  });
}

export function useUpdateEmployerProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateEmployerProfilePayload) =>
      updateMyEmployerProfile(payload),
    onSuccess: (data) => {
      queryClient.setQueryData(EMPLOYER_PROFILE_KEY, data);
    },
  });
}
