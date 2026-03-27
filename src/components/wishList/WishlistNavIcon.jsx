import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { Badge, IconButton, Tooltip } from "@mui/material";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function WishlistNavIcon() {
  const navigate = useNavigate();

  const count = useSelector((s) => s.wishlist.count);        // ✅ الأفضل
  const idsLen = useSelector((s) => s.wishlist.ids.length);  // بديل
  const showCount = count ?? idsLen;

  return (
    <Tooltip title="Wishlist">
      <IconButton onClick={() => navigate("/wishlist")} sx={{ ml: 0.5 }}>
        <Badge
          badgeContent={showCount}
          color="error"
          overlap="circular"
          max={99}
          invisible={!showCount} // يخفيها لو 0
        >
          <FavoriteBorderIcon />
        </Badge>
      </IconButton>
    </Tooltip>
  );
}

export default WishlistNavIcon;
