import { useEffect, useState } from "react";
import axios from "axios";

export const useAccounts = () => {
  const [accounts, setAccounts] = useState([]);

  const [unavailable, setUnavailable] = useState(false);

  const fetchAccounts = () => {
    axios
      .get("/api/accounts")
      .then(function (response) {
        const { accounts } = response.data.body;
        const getCurrency = (currency) => {
          switch (currency) {
            case "eur":
              return {
                currencySign: "€",
                currencyColor: "#42507F",
              };

            case "gbp":
              return {
                currencySign: "£",
                currencyColor: "#008000",
              };

            case "usd":
              return {
                currencySign: "$",
                currencyColor: "#F5855C",
              };

            case "krw":
              return {
                currencySign: "W",
                currencyColor: "#FFAC30",
              };

            default:
              alert("none");
          }
        };
        const accountsWithIds = accounts.map((acc, i) => {
          return {
            ...acc,
            id: i + 1,
            ...getCurrency(acc.currency),
          };
        });
        setAccounts(accountsWithIds);
      })
      .catch(function () {
        setUnavailable(true);
      });
  };

  useEffect(() => {
    fetchAccounts();
  }, []);
  return {
    accounts,
    unavailable,
  };
};
