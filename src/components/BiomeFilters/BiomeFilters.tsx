'use client'
import { MicrobeType } from '@/type/MicrobeType';
import s from './BiomeFilters.module.css'
import { SortValue } from '@/type/SortValue';

type Props = {
    setFilter: React.Dispatch<React.SetStateAction<MicrobeType>>;
    setSort: React.Dispatch<React.SetStateAction<SortValue>>;
}

export const BiomeFilters : React.FC <Props>= ({setFilter, setSort}) => {

    const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setFilter(e.target.value as MicrobeType);
    }

    const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSort(e.target.value as SortValue);
    }

    return(
        <form className={s.filters}>
            <p className={s.filters__filter}>
                <label htmlFor="filter">Filter type: </label>
                <select id="filter" onChange={handleFilterChange}>
                    <option value="all">All</option>
                    <option value="bacteria">Bacteria</option>
                    <option value="fungi">Fungi</option>  
                </select>
            </p>

            <p className={s.sort}>
                <label htmlFor="sort">Sort by abundance: </label>
                <select id="sort" onChange={handleSortChange} defaultValue="default">
                    <option value="default" disabled hidden> </option>
                    <option value="ascending">Ascending</option>
                    <option value="descending">Descending</option>
                </select>
            </p> 
        </form>
    )
}