// src/components/navbar/CategoriesDropdown.jsx
import React, { useState } from "react";
import {
  Button,
  Menu,
  MenuItem,
  CircularProgress,
  Box,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useSelector } from "react-redux";
// import { useNavigate } from "react-router-dom";

const CategoriesDropdown = () => {
//   const navigate = useNavigate();
  const { items, loading } = useSelector((state) => state.categories);

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

//   const handleNavigate = (slug) => {
//     navigate(`/category/${slug}`);
//     handleClose();
//   };

  return (
    <>
      <Button
        color="inherit"
        onClick={handleOpen}
        endIcon={<KeyboardArrowDownIcon />}
        sx={{ textTransform: "none", fontWeight: 600 }}
      >
        Categories
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
      >
        {loading ? (
          <Box sx={{ px: 3, py: 2 }}>
            <CircularProgress size={22} />
          </Box>
        ) : (
          items.map((cat) => (
            <MenuItem
              key={cat._id}
              onClick={() => handleNavigate(cat.slug)}
            >
              {cat.name}
            </MenuItem>
          ))
        )}
      </Menu>
    </>
  );
};

export default CategoriesDropdown;
