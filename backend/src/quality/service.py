from quality.repository import QualityRepository
from quality.models import QualityListItem, FilterListsData, FilterParameters

class QualityService:

    def __init__(self, repository: QualityRepository):
        self.repository = repository

    def get_all_inspections(self, filters: FilterParameters) -> list[QualityListItem]:
        return self.repository.get_quality(filters.from_date, filters.to_date, filters.search, filters.worksNo, filters.partNo, filters.machine, filters.offset, filters.limit)

    def get_filters_data(self) -> FilterListsData:
        return FilterListsData(
            worksNos=self.repository.get_filters_worksorder(),
            partNos=self.repository.get_filters_partnum(),
            machines=self.repository.get_filters_machine()
        )

    def get_quality_details(self, quality_id: int) -> dict:
        inspection = self.repository.get_by_id(quality_id)
        #print(inspection)
        if inspection is None:
            raise ValueError(f"QualityInspection z id {quality_id} nie istnieje")
        return inspection
    