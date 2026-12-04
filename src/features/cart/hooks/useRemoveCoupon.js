
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { removeCoupon } from '../services/cartService'

function useRemoveCoupon() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: removeCoupon,

        onSuccess: () => {
            return queryClient.invalidateQueries({ queryKey: ['cart'] })
        },
    })
}

export default useRemoveCoupon
