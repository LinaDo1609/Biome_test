
import { BiomeItem } from "../BiomeItem/BiomeItem"
import style from './BiomeList.module.scss'
import { Microbe } from "@/type/Microbe"

type Props = {
  data: Microbe[]
}

export const BiomeList : React.FC<Props> = ({data}) => {
    return (
      <div className={style[`biome-list`]}>
        <table className={style[`biome-list__table`]}>
          <thead className={style[`biome-list__header`]}>
            <tr>
              <th className={style[`biome-list__char`]}>#</th>
              <th className={style[`biome-list__char`]}>Name</th>
              <th className={style[`biome-list__char`]}>Type</th>
              <th className={style[`biome-list__char`]}>Abundance</th>
              <th className={style[`biome-list__char`]}>Role</th>
            </tr>
          </thead>

          <tbody className={style[`biome-list__body`]}>
            {data.map(microbe => {
              return(
                <BiomeItem item = {microbe} key ={microbe.id}/>
              )
            })}
          </tbody>
        </table>
      </div>
    )
}