from production.repository import ProductionRepository
from production.models import FilterParameters, FilterListsData, ProductionListItem

class ProductionService:
    def __init__(self, repository: ProductionRepository):
            self.repository = repository

    def get_production(self, filters: FilterParameters) -> list[ProductionListItem]:
          return self.repository.get_production(filters.from_date, filters.to_date, filters.search, filters.worksNo, filters.partNo, filters.offset, filters.limit)

    def get_filters_data(self) -> FilterListsData:
          return FilterListsData(
                worksNos=self.repository.get_filters_worksorder(),
                partNos=self.repository.get_filters_partnum()
          )
    