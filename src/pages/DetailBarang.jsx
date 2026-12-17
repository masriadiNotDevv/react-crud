import {useParams} from 'react-router-dom'
function DetailBarang() {
    const {id} = useParams()
    return (
        <h1>Detail {id}</h1>
    )
}

export default DetailBarang