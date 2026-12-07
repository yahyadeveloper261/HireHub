import multer from "multer";

export const errorMiddleware = (err, req, res, next) => {
  console.log("ERROR:", err);
  console.log("ERROR MESSAGE:", err.message);

  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        success: false,
        message: "Resume must not exceed 2 MB",
      });
    }
  }

  if (err.message === "Only PDF files are allowed") {
    return res.status(400).json({
      success: false,
      message: "Only PDF files are allowed",
    });
  }

  return res.status(500).json({
    success: false,
    message: "Something went wrong",
  });
};
