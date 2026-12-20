import { useEffect, useState } from "react";
import { ThreadCard } from "../components/ThreadCard";
import { me } from "../services/authService.ts";

export default function HomePage() {
	const [info, setInfo] = useState("not logged");
	useEffect(() => {
		me().then((res) => setInfo(res.data)).catch(() => setInfo("not logged"));
	}, []);
	return (
		<div className="flex flex-col items-center bg-slate-100 dark:bg-slate-500 min-h-screen">
			{info}
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
			<ThreadCard
				title="Thread 123"
				content="Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid iure laboriosam commodi deserunt, animi iusto, sunt doloribus maiores similique officia dolore cum nulla velit nobis quibusdam accusantium repellendus rem esse."
				date={new Date()}
			/>
		</div>
	);
}
