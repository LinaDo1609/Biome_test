'use client'

import { Microbe } from '@/type/Microbe'
import { BiomeFilters } from '../BiomeFilters/BiomeFilters'
import { BiomeList } from '../BiomeList/BiomeList'
import style from './Biome.module.scss'
import { microbes } from '@/data/microbes'
import { MicrobeType } from '@/type/MicrobeType'
import { SortValue } from '@/type/SortValue'
import { useMemo, useState } from 'react'

export const Biome = () =>{
    const [filter, setFilter] = useState <MicrobeType>('all');
    const [sort, setSort] = useState<SortValue>('default');

   const filteredData = useMemo(() => {
        let result = [...microbes];

    
         if (filter !== 'all') {
            result = result.filter(microbe => microbe.type === filter);
        }   
 
        switch (sort) {
            case 'ascending':
                result.sort((a, b) => a.abundance - b.abundance);
            break;
            case 'descending':
                result.sort((a, b) => b.abundance - a.abundance);
            break;
        }

        return result;
    }, [filter, sort]);

    return(
        <div className={style.biome}>
            <div className={style.biome__main}>
                <h1 className={style.biome__title}>Microbes:</h1>
                    <div className={style.biome__filter}>
                        <BiomeFilters setFilter = {setFilter} setSort = {setSort}/>
                    </div>
                    <div className={style.biome__list}>
                        <BiomeList data = {filteredData}/>
                    </div>
            </div>
        </div>
    )
}