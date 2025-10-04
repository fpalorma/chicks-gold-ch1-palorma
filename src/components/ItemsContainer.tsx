import { mockItems } from "../mocks/items.mock";
import { GameSelector } from "../shared/components/GameSelector";
import { Pagination } from "../shared/components/Pagination";
import { SearchInput } from "../shared/components/SearchInput";
import { SelectInput } from "../shared/components/SelectInput";
import { ItemCard } from "./ItemCard";
import "./ItemsContainer.css";
export const ItemsContainer = () => {
  return (
    <main className="main-page">
      <div className="main-container">
        <h1>Condimentun consectetur</h1>
        <div className="inputs-container">
          <GameSelector />
          <SearchInput />
          <SelectInput
            label="Price"
            value="All"
            handleOnClick={() => {}}
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <g
                  fill="none"
                  stroke="#3ee5b6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                >
                  <path d="M9.5 3h5A1.5 1.5 0 0 1 16 4.5A3.5 3.5 0 0 1 12.5 8h-1A3.5 3.5 0 0 1 8 4.5A1.5 1.5 0 0 1 9.5 3" />
                  <path d="M4 17v-1a8 8 0 1 1 16 0v1a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4" />
                </g>
              </svg>
            }
          />
          <SelectInput
            label="Item Type"
            value="All"
            handleOnClick={() => {}}
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <g
                  fill="none"
                  stroke="#3ee5b6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                >
                  <path d="M5 21c.5-4.5 2.5-8 7-10" />
                  <path d="M9 18c6.218 0 10.5-3.288 11-12V4h-4.014c-9 0-11.986 4-12 9c0 1 0 3 2 5h3z" />
                </g>
              </svg>
            }
          />
        </div>
        {/* //Inner container// */}
        <div className="inner-container">
          <div className="head-container">
            <small> Showing 15 - from 125</small>
            <SelectInput
              label="Sort By"
              value="Featured"
              handleOnClick={() => {}}
              icon={
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="#3ee5b6"
                    d="M6 3a1 1 0 0 1 .993.883L7 4v3.171a3.001 3.001 0 0 1 0 5.658V20a1 1 0 0 1-1.993.117L5 20v-7.17a3 3 0 0 1-1.995-2.654L3 10l.005-.176A3 3 0 0 1 5 7.17V4a1 1 0 0 1 1-1m6 0a1 1 0 0 1 .993.883L13 4v9.171a3.001 3.001 0 0 1 0 5.658V20a1 1 0 0 1-1.993.117L11 20v-1.17a3 3 0 0 1-1.995-2.654L9 16l.005-.176A3 3 0 0 1 11 13.17V4a1 1 0 0 1 1-1m6 0a1 1 0 0 1 .993.883L19 4v.171a3.001 3.001 0 0 1 0 5.658V20a1 1 0 0 1-1.993.117L17 20V9.83a3 3 0 0 1-1.995-2.654L15 7l.005-.176A3 3 0 0 1 17 4.17V4a1 1 0 0 1 1-1"
                  />
                </svg>
              }
            />
          </div>

          <div className="cards-container">
            {mockItems.map((item) => (
              <ItemCard
                key={item.id}
                name={item.name}
                price={item.price}
                description={item.description}
                image={item.image}
                isOnSale={item.isOnSale}
                stock={item.stock}
                gameIcon={item.gameIcon}
              />
            ))}
          </div>
          <div className="pagination-container">
            <Pagination
              totalPages={11}
              currentPage={1}
              onPageChange={() => {}}
            />
          </div>
        </div>
      </div>
    </main>
  );
};
