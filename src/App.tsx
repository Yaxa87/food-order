import React, { useState } from "react";
import {
  Container,
  Tabs,
  Tab,
  Box,
  AppBar,
  Toolbar,
  Typography,
  Badge,
} from "@mui/material";
import { useSelector } from "react-redux";
import type { RootState } from "./store/index";
import Menu from "./components/Menu";
import Cart from "./components/Cart";
import History from "./components/History";

function App() {
  const [activeTab, setActiveTab] = useState(0);

  const cartItems = useSelector((state: RootState) => state.foodOrder.cart);
  const totalItemsCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        width: "100vw",
      }}
    >
      <AppBar position="sticky">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Grab a Byte!
          </Typography>
        </Toolbar>
      </AppBar>

      {/* this extra container prevents content moving slightly horizontally when scroll bar disappears or appears  */}
      <Box
        sx={{
          flexGrow: 1,
          overflowY: "scroll",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          bgcolor: "#f5f5f5",
        }}
      >
        <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
          <Box
            sx={{ borderBottom: 1, borderColor: "divider", bgcolor: "white" }}
          >
            <Tabs
              value={activeTab}
              onChange={handleTabChange}
              variant="fullWidth"
              aria-label="food order system tabs"
            >
              <Tab label="Menu" />
              <Tab
                label={
                  <Badge badgeContent={totalItemsCount} color="error">
                    Cart
                  </Badge>
                }
              />
              <Tab label="History" />
            </Tabs>
          </Box>

          <Box sx={{ mt: 3 }}>
            {activeTab === 0 && <Menu />}
            {activeTab === 1 && <Cart />}
            {activeTab === 2 && <History />}
          </Box>
        </Container>
      </Box>
    </Box>
  );
}

export default App;
