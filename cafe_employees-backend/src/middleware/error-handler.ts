// Return error 500 for any issues
const errorHandler = (err: any, req: any, res: any, next: any) => {
    console.log(err);
    res.status(500).json({
        status: 500,
        message: "Something went wrong",
        error: err.message,
    })
};

export default errorHandler;