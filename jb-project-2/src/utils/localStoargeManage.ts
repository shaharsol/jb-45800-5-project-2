import type Coin from "../models/coin"

export function saveFavorite(favoritesList:Coin[]){
    localStorage.setItem('favorites',JSON.stringify(favoritesList))
}

export function loadFavorites(){
    const favorites = localStorage.getItem('favorites')
    if (!favorites) return []
    const parsed = JSON.parse(favorites) as Coin[]
    const uniqueById = Array.from(
      new Map(parsed.map((coin) => [coin.id, coin])).values(),
    )
    return uniqueById
}