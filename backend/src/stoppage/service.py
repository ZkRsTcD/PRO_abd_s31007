from stoppage.repository import StoppageRepository
from stoppage.models import StoppageListItem, FilterListsData, FilterParameters, ReasonReportItem, FilterReportParameters


class StoppageService:

    def __init__(self, repository: StoppageRepository):
        self.repository = repository

    def get_stoppage_data(self, filters: FilterParameters) -> list[StoppageListItem]:
        return self.repository.get_stoppage_data(filters.from_date, filters.to_date, filters.search, filters.worksNo, filters.partNo, filters.machine, filters.offset, filters.limit)

    def get_filters_data(self) -> FilterListsData:
        return FilterListsData(
            worksNos=self.repository.get_filters_worksorder(),
            partNos=self.repository.get_filters_partnum(),
            machines=self.repository.get_filters_machine()
        )

    def get_report_data(self, filters: FilterReportParameters) -> list[ReasonReportItem]:
        return self.repository.get_report_data(filters.from_date, filters.to_date, filters.search, filters.worksNo, filters.partNo, filters.machine, filters.mode)
        