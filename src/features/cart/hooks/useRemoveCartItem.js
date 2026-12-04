



import { useMutation, useQueryClient } from '@tanstack/react-query'
import { removeCartItem } from '../services/cartService'
import { calculateCartTotals } from '../utils/cartUtils'

function useRemoveCartItem() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: removeCartItem,

    onMutate: async (productId) => {
      await queryClient.cancelQueries({ queryKey: ['cart'] })

      const previousCart = queryClient.getQueryData(['cart'])

      queryClient.setQueryData(['cart'], (oldCart) => {
        if (!oldCart) return oldCart

        const updatedItems = oldCart.items.filter(
          (item) => item.product !== productId
        )

        return calculateCartTotals(oldCart, updatedItems)
      })

      return { previousCart }
    },

    onError: (_error, _productId, context) => {
      if (context?.previousCart) {
        queryClient.setQueryData(['cart'], context.previousCart)
      }
    },

    onSuccess: (data) => {
      queryClient.setQueryData(['cart'], (oldCart) => {
        if (!oldCart) return data

        const mergedCart = {
          ...oldCart,
          ...data,
          coupon: Object.prototype.hasOwnProperty.call(data, 'coupon')
            ? data.coupon
            : oldCart.coupon,
        }

        return data.items
          ? calculateCartTotals(mergedCart, data.items)
          : mergedCart
      })
    },
  })
}

export default useRemoveCartItem


