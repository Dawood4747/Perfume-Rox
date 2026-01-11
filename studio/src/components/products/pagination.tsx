
'use client';

import {
  Pagination as ShadcnPagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { usePathname, useSearchParams } from 'next/navigation';

export default function Pagination({ totalPages }: { totalPages: number }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get('page')) || 1;

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', pageNumber.toString());
    return `${pathname}?${params.toString()}`;
  };

  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  return (
    <ShadcnPagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href={createPageURL(currentPage - 1)} aria-disabled={isFirstPage} />
        </PaginationItem>
        
        {/* Simple pagination: show current page and ellipsis */}
        {currentPage > 2 && (
            <>
                <PaginationItem>
                    <PaginationLink href={createPageURL(1)}>1</PaginationLink>
                </PaginationItem>
                { currentPage > 3 && <PaginationEllipsis /> }
            </>
        )}

        {currentPage > 1 && (
             <PaginationItem>
                <PaginationLink href={createPageURL(currentPage - 1)}>{currentPage - 1}</PaginationLink>
            </PaginationItem>
        )}

        <PaginationItem>
          <PaginationLink href="#" isActive>
            {currentPage}
          </PaginationLink>
        </PaginationItem>

        {currentPage < totalPages && (
            <PaginationItem>
                <PaginationLink href={createPageURL(currentPage + 1)}>{currentPage + 1}</PaginationLink>
            </PaginationItem>
        )}

        {currentPage < totalPages - 2 && (
            <>
                { currentPage < totalPages - 3 && <PaginationEllipsis /> }
                <PaginationItem>
                    <PaginationLink href={createPageURL(totalPages)}>{totalPages}</PaginationLink>
                </PaginationItem>
            </>
        )}
        

        <PaginationItem>
          <PaginationNext href={createPageURL(currentPage + 1)} aria-disabled={isLastPage} />
        </PaginationItem>
      </PaginationContent>
    </ShadcnPagination>
  );
}
