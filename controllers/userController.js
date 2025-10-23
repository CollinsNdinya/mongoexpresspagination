
export const getUsers = ( req, res, next) => {

    res.status(200).json(res.paginatedResults)
}

export const getPosts = ( req, res, next) => {

    res.status(200).json(res.paginatedResults)
}
