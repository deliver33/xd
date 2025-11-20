raw = localStorage.getItem("persist:auth");
  if (raw) {
     outer = JSON.parse(raw);
     inner = JSON.parse(outer.param);
     token = inner.access_token;
    navigator.clipboard.writeText(token).catch(()=>{});
    prompt("Access Token (copied to clipboard):", token);
  } else {
    alert("token not found");
  }
