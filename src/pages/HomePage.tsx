import ResultGrid from "../components/ResultGrid"
import SearchBar from "../components/SearchBar"
import Tabs from "../components/Tabs"
import { useAppSelector } from "../redux/hooks"

const HomePage = () => {

    const query = useAppSelector((state) => state.search.query)

    return (
        <div>
            <SearchBar />

            <Tabs />

            {query !== '' && <ResultGrid />}
            
        </div>
    )
}

export default HomePage