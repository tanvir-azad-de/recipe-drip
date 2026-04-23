import Link from "next/link"
import { Container } from "@/app/components/ui/Container"
import { ImageIcon } from "@/app/components/ui/ImageIcon"
import { RegularText } from "@/app/components/ui/Texts"
import { CuisineType } from "@/app/types/domain/recipe/attributes"

interface ListItemsProps {
  item: CuisineType
}
const ListItemCuisine: React.FC<ListItemsProps> = ({ item }) => {
    return (
      <Link href={`recipes/complexSearch?cuisine=${item.cuisineName}`}>
          <Container key={item.id} className="group flex items-center justify-start gap-4 border border-transparent p-4 hover:-translate-y-1 hover:border-brandColor-100 hover:shadow-card-hover sm:p-5">
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-primary-light">
              <ImageIcon iconSrc={`/countries/${item.imageId}.png`} />
            </div>
            <div>
              <div className="mb-1 font-montserrat text-[11px] font-semibold uppercase tracking-[0.2em] text-brandColor">
                Cuisine
              </div>
              <RegularText className="font-bold text-primary group-hover:text-brandColor transition-colors">{item.cuisineName}</RegularText>
            </div>
        </Container>
      </Link>
    )
  }

export default ListItemCuisine