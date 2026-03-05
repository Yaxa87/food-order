import { Box, Typography, Button, Paper, Divider, Stack } from "@mui/material";
import { DeleteSweep } from "@mui/icons-material";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store/index";
import { clearHistory } from "../store/cartSlice";

const History = () => {
  const history = useSelector((state: RootState) => state.foodOrder.history);
  const dispatch = useDispatch();

  if (history.length === 0) {
    return (
      <Box sx={{ textAlign: "center", py: 10 }}>
        <Typography variant="h6" color="text.secondary">
          No orders yet. Start eating!
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 2 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: "bold" }}>
          Order History
        </Typography>

        <Button
          variant="text"
          color="error"
          startIcon={<DeleteSweep />}
          onClick={() => dispatch(clearHistory())}
        >
          Clear All
        </Button>
      </Box>

      <Stack spacing={3}>
        {history.map((order) => (
          <Paper
            key={order.id}
            elevation={0}
            sx={{ p: 3, border: "1px solid #e0e0e0", borderRadius: 2 }}
          >
            <Box
              sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}
            >
              <Typography variant="subtitle2" color="text.secondary">
                Placed on: {order.timestamp}
              </Typography>
              <Typography variant="subtitle2" sx={{ fontWeight: "bold" }}>
                ID: #{order.id.slice(-5)}
              </Typography>
            </Box>

            {order.items.map((item) => (
              <Box
                key={item.id}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  my: 0.5,
                }}
              >
                <Typography variant="body2">
                  {item.name} x {item.quantity}
                </Typography>
                <Typography variant="body2">
                  ${(item.price * item.quantity).toFixed(2)}
                </Typography>
              </Box>
            ))}

            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography variant="h6">Total Paid</Typography>
              <Typography variant="h6" color="primary">
                ${order.totalAmount.toFixed(2)}
              </Typography>
            </Box>
          </Paper>
        ))}
      </Stack>
    </Box>
  );
};

export default History;
