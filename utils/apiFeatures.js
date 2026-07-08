// Class hỗ trợ xử lý tìm kiếm, lọc, sắp xếp và phân trang cho các query MongoDB
class APIFeatures {
  constructor(model, queryString) {
    this.model = model;

    this.queryString = queryString;

    this.filterQuery = {};

    this.sortQuery = "-createdAt";

    this.page = 1;

    this.limit = 10;
  }

  /**
   * Search
   */
  search() {
    if (this.queryString.search) {
      const keyword = this.queryString.search;

      this.filterQuery.$or = [
        {
          title: {
            $regex: keyword,

            $options: "i",
          },
        },

        {
          instructor: {
            $regex: keyword,

            $options: "i",
          },
        },
      ];
    }

    return this;
  }

  /**
   * Filter
   */
  filter() {
    if (this.queryString["price[gte]"]) {
      this.filterQuery.price = {
        ...this.filterQuery.price,

        $gte: Number(this.queryString["price[gte]"]),
      };
    }

    if (this.queryString["price[lte]"]) {
      this.filterQuery.price = {
        ...this.filterQuery.price,

        $lte: Number(this.queryString["price[lte]"]),
      };
    }

    return this;
  }

  /**
   * Sort
   */
  sort() {
    if (this.queryString.sort) {
      this.sortQuery = this.queryString.sort;
    }

    return this;
  }

  /**
   * Pagination
   */
  paginate() {
    this.page = Number(this.queryString.page) || 1;

    this.limit = Number(this.queryString.limit) || 10;

    return this;
  }

  /**
   * Execute Query
   */
  async execute() {
    const skip = (this.page - 1) * this.limit;

    const total = await this.model.countDocuments(this.filterQuery);

    const data = await this.model
      .find(this.filterQuery)

      .sort(this.sortQuery)

      .skip(skip)

      .limit(this.limit);

    return {
      total,

      page: this.page,

      limit: this.limit,

      totalPages: Math.ceil(total / this.limit),

      hasNextPage: this.page < Math.ceil(total / this.limit),

      hasPrevPage: this.page > 1,

      data,
    };
  }
}

export default APIFeatures;
