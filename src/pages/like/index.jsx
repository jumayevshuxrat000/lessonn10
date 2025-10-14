import React from "react";
import { useSelector } from "react-redux";
import Card from "../../components/card";

const Like = () => {
  const { like } = useSelector((state) => state.likeSlice);

  return (
    <>
    <h1 className="font-bold mb-3">Like page</h1>
      <div className="grid grid-cols-5 gap-3">
        {like.map((value) => (
          <Card key={value.id} {...value} />
        ))}
      </div>
    </>
  );
};

export default Like;
