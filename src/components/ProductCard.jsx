import React from "react";
import { Card, CardContent, Typography, Button } from "@mui/material";

const ProductCard = ({ title, price,image }) => {
  return (
    <Card sx={{ maxWidth: 250, margin: 2 }}>
      <CardContent>
        <Typography variant="h6">{name}</Typography>
        <Typography variant="body2" color="text.secondary">
          Price: ${price}
        </Typography>
        <Button variant="contained" sx={{ marginTop: 2 }}>
          Buy Now
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;
