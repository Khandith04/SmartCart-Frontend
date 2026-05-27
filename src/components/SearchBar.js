function SearchBar({

search,
setSearch

}){

return(

<input

className="search-box"

type="text"

placeholder="Search products..."

value={search}

onChange={(e)=>

setSearch(
e.target.value
)

}

/>

)

}

export default SearchBar;