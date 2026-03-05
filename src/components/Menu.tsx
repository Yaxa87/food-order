import {
  Box,
  Button,
  Card,
  CardContent,
  Typography,
  Grid,
  Divider,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { MENU_ITEMS } from "../data/mockData";
import type { FoodItem } from "../types";

const Menu = () => {
  const dispatch = useDispatch();

  const categories = Array.from(
    new Set(MENU_ITEMS.map((item) => item.category))
  );

  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold" }}>
        Menu
      </Typography>

      {categories.map((category) => (
        <Box key={category} sx={{ mb: 6 }}>
          <Typography
            variant="h5"
            color="primary"
            sx={{ mb: 2, fontWeight: "medium" }}
          >
            {category}
          </Typography>
          <Divider sx={{ mb: 3 }} />

          <Grid container spacing={3}>
            {MENU_ITEMS.filter((item) => item.category === category).map(
              (item: FoodItem) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.id}>
                  <Card
                    variant="outlined"
                    sx={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" component="div">
                        {item.name}
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        ${item.price.toFixed(2)}
                      </Typography>
                    </CardContent>
                    <Box sx={{ p: 2, pt: 0 }}>
                      <Button
                        fullWidth
                        variant="contained"
                        onClick={() => dispatch(addToCart(item))}
                        size="small"
                      >
                        Add to Cart
                      </Button>
                    </Box>
                  </Card>
                </Grid>
              )
            )}
          </Grid>
        </Box>
      ))}
    </Box>
  );
};

export default Menu;
