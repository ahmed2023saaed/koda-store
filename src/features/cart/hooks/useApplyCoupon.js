
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { applyCoupon } from '../services/cartService'

function useApplyCoupon() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: applyCoupon,

        onSuccess: () => {
            return queryClient.invalidateQueries({ queryKey: ['cart'] })
        },
    })
}

export default useApplyCoupon
