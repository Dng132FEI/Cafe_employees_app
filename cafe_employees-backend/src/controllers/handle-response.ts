const handleResponse = (res: any, status: any, message: any, data: any) => {
    res.status(status).json({
        status,
        message, 
        data
    })
}

export default handleResponse;