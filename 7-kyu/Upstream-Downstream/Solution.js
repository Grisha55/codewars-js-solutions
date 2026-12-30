function time(distance, boatSpeed, stream) {
  const parts = stream.split(" ");
  let streamSpeed = 0;
  let direction = "";

  for (const part of parts) {
    if (part === "Downstream" || part === "Upstream") {
      direction = part;
    } else if (!isNaN(Number(part))) {
      streamSpeed = Number(part);
    }
  }

  let actualSpeed = boatSpeed;
  if (direction === "Downstream") actualSpeed += streamSpeed;
  else if (direction === "Upstream") actualSpeed -= streamSpeed;

  return Number((distance / actualSpeed).toFixed(2));
}
