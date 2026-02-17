import { Microbe } from "@/type/Microbe"
import style from './BiomeItem.module.scss';

type Props = {
    item : Microbe;
}

export const BiomeItem : React.FC<Props> = ({item}) =>{
    return(
        <tr className={style[`biome-item`]}>
            <td className={style[`biome-item__details`]}>
                {item.id}
            </td>
            <td className={style[`biome-item__details`]}>
                {item.name}
            </td>
            <td className={style[`biome-item__details`]}>
                {item.type}
            </td>
            <td className={style[`biome-item__details`]}>
                {item.abundance}
            </td>
            <td className={style[`biome-item__details`]}>
                {item.role}
            </td>
        </tr>
    )
}