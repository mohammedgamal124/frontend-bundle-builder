import { useContext } from "react";
import { BundleContext } from "../store/BundleContext";

export default function useBundle() {
  return useContext(BundleContext);
}