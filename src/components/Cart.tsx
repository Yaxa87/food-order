import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Button,
} from "@mui/material";
import { Add, Remove, ShoppingCartCheckout } from "@mui/icons-material";
import { useSelector, useDispatch } from "react-redux";
import { updateQuantity, submitOrder } from "../store/cartSlice";
import { RootState } from "../store"; // will add in next step

const Cart = () => {
  const cartItems = useSelector((state: RootState) => state.foodOrder.cart);
  const dispatch = useDispatch();

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return <Typography sx={{ p: 3 }}>Your cart is empty.</Typography>;
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Your Cart
      </Typography>
      <List>
        {cartItems.map((item) => (
          <ListItem key={item.id} divider>
            <ListItemText
              primary={item.name}
              secondary={`$${item.price.toFixed(2)} x ${item.quantity}`}
            />
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <IconButton // decrease quantity
                onClick={() =>
                  dispatch(updateQuantity({ id: item.id, delta: -1 }))
                }
              >
                <Remove />
              </IconButton>
              <Typography>{item.quantity}</Typography>
              <IconButton // increase quantity
                onClick={() =>
                  dispatch(updateQuantity({ id: item.id, delta: 1 }))
                }
              >
                <Add />
              </IconButton>
            </Box>
          </ListItem>
        ))}
      </List>

      <Box sx={{ mt: 3, p: 2, bgcolor: "#f5f5f5", borderRadius: 2 }}>
        <Typography variant="h6">Total: ${totalPrice}</Typography>
        <Button
          variant="contained"
          color="success"
          fullWidth
          startIcon={<ShoppingCartCheckout />}
          sx={{ mt: 2 }}
          onClick={() => dispatch(submitOrder())}
        >
          Submit Order
        </Button>
      </Box>
    </Box>
  );
};

export default Cart;
