import BnbPoolCard from "./BnbPoolCard";
import UsdtPoolCard from "./UsdtPoolCard";
import {
  BNB_STAKING_ADDRESS,
  USDT_STAKING_ADDRESS
} from "../../../config/contracts2";
import NormalPoolCard from "./../NormalPoolCard";
import { NORMAL_STAKING_ADDRESS } from "../../../config/contracts";

export const StakingBNBUSDTPage = () => {
  return (
    <div>

        <div className="grid md:grid-cols-2 gap-8">
          <NormalPoolCard contractAddress={NORMAL_STAKING_ADDRESS} />
          <BnbPoolCard contractAddress={BNB_STAKING_ADDRESS} />
          <UsdtPoolCard contractAddress={USDT_STAKING_ADDRESS} />
        </div>
    </div>
  );
};
